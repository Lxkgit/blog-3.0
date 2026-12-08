import { defineStore } from 'pinia'
import { ref } from 'vue'

export const systemStore = defineStore(
  'system',
  () => {
    // markdown目录(sessionStorage)
    let outline = ref({})

    // markdown目录是否显示
    let outlineShow = ref(true)

    // 登录后跳转页
    let nextPath = ref('/admin')

    // 是否保持登录
    let keepLogin = ref(false)

    // 保持登录用户信息(localStorage)
    let userLocal = ref({
      refresh_token: '',
      username: '',
      password: '',
    })

    // 临时登录用户信息(sessionStorage)
    let userSession = ref({
      rz_id: '',
      user_id: '',
      access_token: '',
    })

    // 登陆用户信息
    let userMessage = ref({
      userId: '',
      username: '',
    })

    let userInfo = ref({
      name: '',
      nickname: '',
      headImg: '',
      email: '',
    })

    let callback = ref({
      serviceIp: '',
      callbackUrl: '',
    })

    // 个人中心导航栏是否折叠
    let asideMenuFold = ref(false)

    // 默认主题色
    let theme = ref('#409eff')

    // 导航栏样式
    let navigation = ref('auto')

    // 当前激活的导航栏菜单id
    let menuIndex = ref('1')

    // 是否开启深色模式
    let isDark = ref(false)

    // 用户是否登录
    let isLogin = ref(false)

    let sideBar = ref(false)

    // 是否获取过socket信息
    let socketFlag = ref(false)

    // 全局socket
    let globalSocket = ref(false)

    // 用户socket
    let userSocket = ref(false)

    // 服务器IP
    let serviceIP = ref('')

    // 设置markdown目录内容
    function setOutline(value: any) {
      outline.value = value
    }

    // 设置markdown是否显示
    function setOutlineShow() {
      outlineShow.value = !outlineShow.value
    }

    // 设置登录后跳转的地址
    function setNextPath(path: any) {
      nextPath.value = path
    }

    // 是否保持登录
    function setKeepLogin(value: any) {
      keepLogin.value = value
    }

    // 用户信息（保持登录）
    function setUserLocal(value: any) {
      userLocal.value = value
    }

    // 用户信息（临时存储）
    function setUserSession(value: any) {
      userSession.value = value
    }

    // 用户信息（临时存储）
    function setUserMessage(value: any) {
      userMessage.value = value
    }

    // 个人中心导航栏是否折叠
    function setAsideMenuFold(value: any) {
      asideMenuFold.value = value
    }

    // 设置主题色
    function setTheme(value: any) {
      theme.value = value
    }

    // 设置导航栏模式
    function setNavigation(value: any) {
      navigation.value = value
    }

    // 设置导航栏当前激活的菜单id
    function setMenuIndex(value: any) {
      menuIndex.value = value
    }

    // 设置深色模式
    function setDark(value: any) {
      isDark.value = value
    }

    function setSocketFlag(value: any) {
      socketFlag.value = value
    }

    // 设置全局socket是否开启
    function setGlobalSocket(value: any) {
      globalSocket.value = value
    }

    // 设置用户socket是否开启
    function setUserSocket(value: any) {
      userSocket.value = value
    }

    // 设置服务器IP
    function setServiceIP(value: any) {
      serviceIP.value = value
    }

    return {
      outline,
      outlineShow,
      nextPath,
      keepLogin,
      userLocal,
      userSession,
      userMessage,
      userInfo,
      callback,

      asideMenuFold,
      theme,
      navigation,
      menuIndex,
      isDark,
      isLogin,
      sideBar,
      socketFlag,
      globalSocket,
      userSocket,
      serviceIP,

      setOutline,
      setOutlineShow,
      setNextPath,
      setKeepLogin,
      setUserLocal,
      setUserSession,
      setUserMessage,
      setAsideMenuFold,
      setTheme,
      setNavigation,
      setMenuIndex,
      setDark,
      setSocketFlag,
      setGlobalSocket,
      setUserSocket,
      setServiceIP,
    }
  },
  {
    persist: [
      {
        storage: sessionStorage,
        pick: [
          'outline',
          'outlineShow',
          'nextPath',
          'keepLogin',
          'callback',
          'userInfo',
          'userSession',
          'userMessage',
          'asideMenuFold',
          'theme',
          'navigation',
          'menuIndex',
          'isDark',
          'isLogin',
          'sideBar',
          'socketFlag',
          'globalSocket',
          'userSocket',
          'serviceIP',
        ],
      },
      {
        storage: localStorage,
        pick: ['userLocal'],
      },
    ],
  },
)
