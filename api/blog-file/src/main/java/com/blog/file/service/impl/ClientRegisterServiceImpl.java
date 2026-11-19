package com.blog.file.service.impl;

import com.alibaba.fastjson2.JSONObject;
import com.blog.file.service.ClientRegisterService;
import com.blog.redis.service.RedisService;
import jakarta.annotation.Resource;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * @Description 客户端注册服务
 * @Author lxk
 * @CreateTime 2026-11-19
 */

@Service
public class ClientRegisterServiceImpl implements ClientRegisterService {

    public static final String CLIENT_LIST = "FILE:CLIENT:";

    @Resource
    private RedisService redisService;

    @Override
    public void registerClient(JSONObject jsonObject) {
        redisService.setString(CLIENT_LIST + jsonObject.getString("key"), jsonObject.toString(), 300);
    }

    @Override
    public List<String> listClient() {
        return redisService.getStringList(CLIENT_LIST + "*");
    }

    @Override
    public void heartBeat(String key) {
        redisService.setExpire(CLIENT_LIST + key, 300);
    }
}
