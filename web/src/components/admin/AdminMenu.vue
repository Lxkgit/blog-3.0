
<template>
  <transition
    enter-active-class="animate__animated animate__fadeInDown"
    leave-active-class="animate__animated animate__fadeOutUp"
    mode="in-out"
  >
    <header v-if="navigationType === 'show'" class="navigation-show">
      <!-- 左侧 -->
      <div class="header-left">
        <div class="logo" @click="router.push('/')">
          <span class="logo-title"> GSZero博客管理中心 </span>
        </div>
      </div>

      <!-- 右侧 -->
      <div class="header-right">
        <!-- 设置 -->
        <el-tooltip effect="dark" content="设置" placement="bottom">
          <button class="header-action" type="button" @click="drawer = true">
            <MyIcon type="icon-setting" />
          </button>
        </el-tooltip>

        <!-- 侧边栏 -->
        <MenuSideBar v-model="drawer" :kind="props.kind" />

        <!-- 用户 -->
        <div v-if="isLogin" class="user-wrapper">
          <el-dropdown trigger="click" @visible-change="dropdownChange">
            <div class="user-info">
              <el-avatar class="user-avatar" :src="profile.headImg" />

              <span class="user-name">
                {{ profile.nickname || userName || store.userLocal.username }}
              </span>

              <el-icon class="dropdown-icon">
                <ArrowUp v-if="isDropdown" />
                <ArrowDown v-else />
              </el-icon>
            </div>

            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="openProfileDialog">
                  个人资料
                </el-dropdown-item>
                <el-dropdown-item @click="userLogoutFun">
                  退出登录
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </div>
    </header>
  </transition>

  <!-- 个人资料 -->
  <el-dialog
    v-model="profileDialog"
    title="个人资料"
    width="460px"
    destroy-on-close
  >
    <el-form
      ref="profileFormRef"
      :model="profile"
      :rules="profileRules"
      label-width="72px"
    >
      <el-form-item label="头像">
        <ImgUpload
          :key="uploadKey"
          :img-list="profile.headImg ? [profile.headImg] : ['']"
          :num="1"
          file-type-code="1"
          file-path-code="3"
          :cropper="1"
          :auto-crop-width="100"
          :auto-crop-height="100"
          @upload="profileHeadUpload"
        />
      </el-form-item>

      <el-form-item label="昵称" prop="nickname">
        <el-input
          v-model="profile.nickname"
          maxlength="30"
          show-word-limit
          placeholder="请输入昵称"
          clearable
        />
      </el-form-item>

      <el-form-item label="邮箱" prop="email">
        <el-input
          v-model="profile.email"
          maxlength="100"
          placeholder="请输入邮箱"
          clearable
        />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="profileDialog = false">
        取消
      </el-button>

      <el-button
        type="primary"
        :loading="profileSaving"
        @click="saveProfile"
      >
        保存
      </el-button>
    </template>
  </el-dialog>

  <!-- 占位，防止 fixed header 遮挡页面 -->
  <div class="placeholder"></div>
</template>

<script setup lang="ts">
import MenuSideBar from '@/components/common/MenuSideBar.vue'
import ImgUpload from '@/components/common/ImgUpload.vue'

import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'

import { ArrowDown, ArrowUp } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'

import icon from '@/utils/icon'
import { systemStore } from '@/store/system'
import user from '@/utils/user'
import navigation from '@/utils/navigation'

import { getUserProfileApi, updateUserApi } from '@/api/user'

// ==================== 初始化 ====================

const router = useRouter()
const store = systemStore()

const { MyIcon } = icon()
const { navigationType } = navigation()
const { isLogin, userName, userLogoutFun } = user()

const props = defineProps({
  // 导航栏类型（前台 / 后台）
  kind: {
    type: String,
    required: false,
    default: 'front',
  },
})

// ==================== 用户下拉菜单 ====================

const isDropdown = ref(false)

const dropdownChange = (value: boolean) => {
  isDropdown.value = value
}

// ==================== 个人资料 ====================

const profileDialog = ref(false)
const profileSaving = ref(false)
const uploadKey = ref(0)

const profileFormRef = ref<FormInstance>()

const profile = reactive({
  nickname: '',
  headImg: '',
  email: '',
})

// 表单校验
const profileRules: FormRules = {
  nickname: [
    {
      required: true,
      message: '请输入昵称',
      trigger: 'blur',
    },
    {
      max: 30,
      message: '昵称不能超过30个字符',
      trigger: 'blur',
    },
  ],
  email: [
    {
      type: 'email',
      message: '请输入正确的邮箱地址',
      trigger: 'blur',
    },
  ],
}

// 获取个人资料
async function getProfileData() {
  const userId = store.userSession.user_id

  if (!userId) {
    return
  }

  try {
    const res: any = await getUserProfileApi()

    if (res.code === 200 && res.result) {
      profile.nickname = res.result.nickname || ''
      profile.headImg = res.result.headImg || ''
      profile.email = res.result.email || ''

      // 同步全局用户信息
      Object.assign(store.userInfo, {
        nickname: profile.nickname,
        headImg: profile.headImg,
        email: profile.email,
      })
    } else {
      ElMessage.error(res.message || '获取个人资料失败')
    }
  } catch (error) {
    ElMessage.error('获取个人资料失败')
  }
}

// 打开个人资料弹窗
async function openProfileDialog() {
  await getProfileData()

  uploadKey.value++
  profileDialog.value = true
}

// 头像上传回调
function profileHeadUpload(upload: any) {
  if (upload) {
    profile.headImg =
      upload.fileUrl ||
      upload[0]?.fileUrl ||
      upload[0] ||
      ''
  }
}

// 保存个人资料
async function saveProfile() {
  if (!profileFormRef.value) {
    return
  }

  try {
    await profileFormRef.value.validate()
  } catch {
    return
  }

  profileSaving.value = true

  try {
    const res: any = await updateUserApi({
      id: store.userSession.user_id,
      nickname: profile.nickname.trim(),
      headImg: profile.headImg,
      email: profile.email.trim(),
    })

    if (res.code === 200) {
      // 更新顶部显示
      profile.nickname = profile.nickname.trim()
      profile.email = profile.email.trim()

      // 同步全局用户信息
      Object.assign(store.userInfo, {
        nickname: profile.nickname,
        headImg: profile.headImg,
        email: profile.email,
      })

      ElMessage.success('个人资料保存成功')
      profileDialog.value = false
    } else {
      ElMessage.error(res.message || '个人资料保存失败')
    }
  } catch (error) {
    ElMessage.error('个人资料保存失败')
  } finally {
    profileSaving.value = false
  }
}

// ==================== 设置 ====================

const drawer = ref(false)

// ==================== 初始化 ====================

onMounted(() => {
  isLogin.value = store.isLogin

  if (isLogin.value) {
    getProfileData()
  }
})
</script>

<style scoped>
/* =========================================================
   Header
   ========================================================= */

.navigation-show {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;

  width: 100%;
  height: 60px;

  display: flex;
  align-items: center;

  box-sizing: border-box;

  background-color: var(--el-bg-color-overlay);
  border-bottom: 1px solid var(--el-border-color);

  box-shadow: var(--el-box-shadow-light);
}

/* =========================================================
   左侧
   ========================================================= */

.header-left {
  min-width: 0;
  flex: 1;

  height: 100%;

  display: flex;
  align-items: center;
}

.logo {
  height: 100%;

  display: flex;
  align-items: center;

  padding: 0 20px;

  cursor: pointer;
  user-select: none;

  transition: background-color 0.2s ease;
}

.logo:hover {
  background-color: var(--el-fill-color-light);
}

.logo-title {
  color: var(--el-text-color-primary);

  font-size: 22px;
  font-weight: 700;

  line-height: 1;

  white-space: nowrap;
}

/* =========================================================
   右侧
   ========================================================= */

.header-right {
  height: 100%;

  display: flex;
  align-items: center;

  gap: 8px;

  padding-right: 16px;

  flex-shrink: 0;
}

/* =========================================================
   顶部操作按钮
   ========================================================= */

.header-action {
  width: 40px;
  height: 40px;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 0;

  border: 0;
  border-radius: 8px;

  background: transparent;

  color: var(--el-text-color-regular);

  font-size: 22px;

  cursor: pointer;

  transition:
    color 0.2s ease,
    background-color 0.2s ease,
    transform 0.2s ease;
}

.header-action:hover {
  color: var(--el-color-primary);

  background-color: var(--el-fill-color-light);
}

.header-action:active {
  transform: scale(0.92);
}

/* =========================================================
   用户
   ========================================================= */

.user-wrapper {
  height: 100%;

  display: flex;
  align-items: center;
}

.user-info {
  height: 42px;

  display: flex;
  align-items: center;

  padding: 0 8px;

  border-radius: 8px;

  outline: none;

  cursor: pointer;

  transition: background-color 0.2s ease;
}

.user-info:hover {
  background-color: var(--el-fill-color-light);
}

.user-avatar {
  width: 34px;
  height: 34px;

  flex-shrink: 0;
}

.user-name {
  max-width: 130px;

  margin-left: 8px;

  overflow: hidden;

  color: var(--el-text-color-primary);

  font-size: 14px;

  line-height: 1;

  white-space: nowrap;
  text-overflow: ellipsis;
}

.dropdown-icon {
  margin-left: 5px;

  color: var(--el-text-color-secondary);

  font-size: 14px;
}

/* =========================================================
   Placeholder
   ========================================================= */

.placeholder {
  height: 60px;
}

/* =========================================================
   平板 / 手机
   ========================================================= */

@media screen and (max-width: 768px) {
  .logo {
    padding: 0 12px;
  }

  .logo-title {
    font-size: 18px;
  }

  .header-right {
    gap: 4px;

    padding-right: 8px;
  }

  .header-action {
    width: 38px;
    height: 38px;
  }

  .user-name {
    display: none;
  }

  .dropdown-icon {
    display: none;
  }

  .user-info {
    padding: 0 5px;
  }
}

/* =========================================================
   超小屏幕
   ========================================================= */

@media screen and (max-width: 420px) {
  .logo {
    max-width: 100%;

    overflow: hidden;
  }

  .logo-title {
    max-width: 100%;

    overflow: hidden;

    font-size: 16px;

    text-overflow: ellipsis;
  }

  .header-right {
    gap: 2px;
  }
}
</style>
