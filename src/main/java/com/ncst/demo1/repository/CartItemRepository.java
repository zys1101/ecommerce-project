package com.ncst.demo1.repository;

import com.ncst.demo1.entity.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    // 根据用户ID查询他的所有购物车项
    List<CartItem> findByUserId(Long userId);
    // 在 CartItemRepository 中增加方法
    Optional<CartItem> findByIdAndUserId(Long id, Long userId);

    // 删除用户购物车中的某一条（需要同时校验userId）
    void deleteByIdAndUserId(Long id, Long userId);
}