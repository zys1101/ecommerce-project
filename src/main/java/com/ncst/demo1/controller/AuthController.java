package com.ncst.demo1.controller;

import com.ncst.demo1.entity.User;
import com.ncst.demo1.repository.UserRepository;
import com.ncst.demo1.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    // 注册
    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@RequestBody Map<String, String> body) {
        String username = body.get("username");
        String password = body.get("password");
        String email = body.getOrDefault("email", "");   // 如果没传 email，默认为空字符串

        // 基本参数校验
        if (username == null || username.trim().length() < 3) {
            return ResponseEntity.badRequest().body(Map.of(
                    "code", 400,
                    "message", "用户名至少需要3个字符"
            ));
        }
        if (password == null || password.length() < 6) {
            return ResponseEntity.badRequest().body(Map.of(
                    "code", 400,
                    "message", "密码至少需要6个字符"
            ));
        }

        // 检查用户名是否已存在
        if (userRepository.existsByUsername(username)) {
            return ResponseEntity.badRequest().body(Map.of(
                    "code", 400,
                    "message", "用户名已存在"
            ));
        }

        // 创建用户并加密密码
        User user = new User(username, passwordEncoder.encode(password));
        user.setEmail(email);
        userRepository.save(user);

        return ResponseEntity.ok(Map.of(
                "code", 200,
                "message", "注册成功"
        ));
    }

    // 登录
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, String> body) {
        String username = body.get("username");
        String password = body.get("password");

        Optional<User> userOpt = userRepository.findByUsername(username);
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(401).body(Map.of(
                    "code", 401,
                    "message", "用户名或密码错误"
            ));
        }

        User user = userOpt.get();
        if (!passwordEncoder.matches(password, user.getPassword())) {
            return ResponseEntity.status(401).body(Map.of(
                    "code", 401,
                    "message", "用户名或密码错误"
            ));
        }

        // 生成 JWT 并返回
        String token = jwtUtil.generateToken(user.getUsername());
        return ResponseEntity.ok(Map.of(
                "code", 200,
                "message", "登录成功",
                "data", Map.of("token", token)
        ));
    }

    @GetMapping("/user/me")
    public ResponseEntity<Map<String, Object>> currentUser(@RequestHeader(value = "Authorization", required = false) String auth) {
        if (auth == null || !auth.startsWith("Bearer ")) {
            return ResponseEntity.status(401).body(Map.of("code", 401, "message", "未登录"));
        }
        String token = auth.substring(7);
        String username = jwtUtil.getUsernameFromToken(token);   // 你的 JwtUtil
        Optional<User> userOpt = userRepository.findByUsername(username);
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(401).body(Map.of("code", 401, "message", "用户不存在"));
        }
        User user = userOpt.get();
        return ResponseEntity.ok(Map.of(
                "code", 200,
                "data", Map.of("id", user.getId(), "username", user.getUsername(), "email", user.getEmail())
        ));
    }
}