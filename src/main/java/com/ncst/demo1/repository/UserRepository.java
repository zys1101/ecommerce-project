package com.ncst.demo1.repository;

import com.ncst.demo1.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    // 根据用户名查询用户
    Optional<User> findByUsername(String username);

    // 检查用户名是否已存在（用于注册去重）
    boolean existsByUsername(String username);
}