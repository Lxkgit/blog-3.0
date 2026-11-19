package com.blog.file.controller;

import com.alibaba.fastjson2.JSONObject;
import com.blog.core.domain.file.device.vo.DeviceVo;
import com.blog.core.exception.ServiceException;
import com.blog.core.result.Result;
import com.blog.core.result.ResultFactory;
import com.blog.core.valication.group.InsertGroup;
import com.blog.file.service.ClientRegisterService;
import jakarta.annotation.Resource;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

/**
 * @Description 客户端注册接口
 * @Author lxk
 * @CreateTime 2026-11-19
 */

@RestController
@RequestMapping("/client")
public class ClientRegisterController {

    @Resource
    private ClientRegisterService clientRegisterService;

    /**
     * 客户端注册
     *
     * @param jsonObject
     * @return
     */
    @PostMapping("/register")
    public Result register(@RequestBody JSONObject jsonObject) {
        clientRegisterService.registerClient(jsonObject);
        return ResultFactory.buildSuccessResult();
    }

    /**
     * 客户端注册
     *
     * @return
     */
    @GetMapping("/list")
    public Result list() {
        return ResultFactory.buildSuccessResult(clientRegisterService.listClient());
    }

    /**
     * 客户端注册
     *
     * @return
     */
    @GetMapping("/heartBeat")
    public Result heartBeat(@RequestParam(value = "key") String key) {
        clientRegisterService.heartBeat(key);
        return ResultFactory.buildSuccessResult();
    }
}
