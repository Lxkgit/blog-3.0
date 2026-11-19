package com.blog.file.service;

import com.alibaba.fastjson2.JSONObject;

import java.util.List;

/**
 * @author lxk
 * @description 客户端注册服务
 * @date 2026/11/19
 */

public interface ClientRegisterService {

    void registerClient(JSONObject jsonObject);

    List<String> listClient();

    void heartBeat(String key);
}
