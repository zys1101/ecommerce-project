package com.ncst.demo1.controller;

import com.ncst.demo1.entity.CartItem;
import com.ncst.demo1.entity.User;
import com.ncst.demo1.repository.CartItemRepository;
import com.ncst.demo1.repository.UserRepository;
import com.ncst.demo1.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class CartController {

    @Autowired
    private CartItemRepository cartRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private JwtUtil jwtUtil;

    // 从请求头中解析出当前用户ID（内部方法）
    private Long getCurrentUserId(String authHeader) {
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            String username = jwtUtil.getUsernameFromToken(token);
            Optional<User> userOpt = userRepo.findByUsername(username);
            return userOpt.map(User::getId).orElse(null);
        }
        return null;
    }

    // GET 获取购物车列表
    @GetMapping("/cart")
    public ResponseEntity<Map<String, Object>> getCart(@RequestHeader(value = "Authorization", required = false) String auth) {
        Long userId = getCurrentUserId(auth);
        if (userId == null) return ResponseEntity.status(401).body(Map.of("code", 401, "message", "未登录"));

        List<CartItem> items = cartRepo.findByUserId(userId);
        List<Map<String, Object>> data = new ArrayList<>();
        for (CartItem item : items) {
            Map<String, Object> map = new LinkedHashMap<>();
            map.put("id", item.getId());
            map.put("productId", item.getProductId());
            map.put("name", item.getProductName());
            map.put("price", item.getPrice());
            map.put("image", item.getProductImage());
            map.put("quantity", item.getQuantity());
            data.add(map);
        }
        return ResponseEntity.ok(Map.of("code", 200, "data", data));
    }

    // POST 添加商品到购物车
    @PostMapping("/cart/items")
    public ResponseEntity<Map<String, Object>> addItem(@RequestHeader(value = "Authorization", required = false) String auth,
                                                       @RequestBody Map<String, Object> body) {
        Long userId = getCurrentUserId(auth);
        if (userId == null) return ResponseEntity.status(401).body(Map.of("code", 401, "message", "未登录"));

        Long productId = Long.valueOf(body.get("productId").toString());
        Integer quantity = Integer.valueOf(body.get("quantity").toString());

        // 简单起见，这里没有去查商品表，实际应该从商品表拿名字价格等
        CartItem item = new CartItem();
        item.setUserId(userId);
        item.setProductId(productId);
        item.setProductName("商品" + productId);  // 临时
        item.setPrice(BigDecimal.ZERO);
        item.setProductImage("📦");
        item.setQuantity(quantity);
        item.setCreateTime(LocalDateTime.now());
        item.setUpdateTime(LocalDateTime.now());
        cartRepo.save(item);

        return ResponseEntity.ok(Map.of("code", 200, "message", "添加成功"));
    }

    // PUT 修改数量
    @PutMapping("/cart/items/{itemId}")
    public ResponseEntity<Map<String, Object>> updateQuantity(@PathVariable Long itemId,
                                                              @RequestHeader(value = "Authorization", required = false) String auth,
                                                              @RequestBody Map<String, Object> body) {
        Long userId = getCurrentUserId(auth);
        if (userId == null) return ResponseEntity.status(401).body(Map.of("code", 401, "message", "未登录"));

        Optional<CartItem> opt = cartRepo.findById(itemId);
        if (opt.isEmpty() || !opt.get().getUserId().equals(userId)) {
            return ResponseEntity.badRequest().body(Map.of("code", 400, "message", "无权操作"));
        }
        CartItem item = opt.get();
        item.setQuantity(Integer.valueOf(body.get("quantity").toString()));
        item.setUpdateTime(LocalDateTime.now());
        cartRepo.save(item);
        return ResponseEntity.ok(Map.of("code", 200, "message", "修改成功"));
    }

    // DELETE 删除一条
    @DeleteMapping("/cart/items/{itemId}")
    public ResponseEntity<Map<String, Object>> deleteItem(@PathVariable Long itemId,
                                                          @RequestHeader(value = "Authorization", required = false) String auth) {
        Long userId = getCurrentUserId(auth);
        if (userId == null) return ResponseEntity.status(401).body(Map.of("code", 401, "message", "未登录"));

        Optional<CartItem> optionalItem = cartRepo.findByIdAndUserId(itemId, userId);
        if (optionalItem.isEmpty()) {
            // 该条记录不存在或不属于当前用户
            return ResponseEntity.badRequest().body(Map.of("code", 400, "message", "该购物车项不存在"));
        }

        cartRepo.delete(optionalItem.get());   // 或者直接使用 deleteById
        return ResponseEntity.ok(Map.of("code", 200, "message", "删除成功"));
    }

    // DELETE 清空购物车
    @DeleteMapping("/cart")
    public ResponseEntity<Map<String, Object>> clearCart(@RequestHeader(value = "Authorization", required = false) String auth) {
        Long userId = getCurrentUserId(auth);
        if (userId == null) return ResponseEntity.status(401).body(Map.of("code", 401, "message", "未登录"));
        List<CartItem> list = cartRepo.findByUserId(userId);
        cartRepo.deleteAll(list);
        return ResponseEntity.ok(Map.of("code", 200, "message", "清空成功"));
    }
}