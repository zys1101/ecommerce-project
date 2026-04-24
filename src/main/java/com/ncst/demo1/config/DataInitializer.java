package com.ncst.demo1.config;

import com.ncst.demo1.entity.Product;
import com.ncst.demo1.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import java.util.List;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(ProductRepository repo) {
        return args -> {
//            if (repo.count() == 0) { // 只有表为空时才插入，避免重复
//                List<Product> products = List.of(
//                        new Product("Apple iPhone 16 Pro Max", 9999.0, 10999.0, "📱", 12345),
//                        new Product("MacBook Pro 16英寸", 19999.0, null, "💻", 8921),
//                        new Product("AirPods Pro 第二代", 1899.0, 1999.0, "🎧", 25678),
//                        new Product("索尼 WH-1000XM5", 2299.0, null, "🎵", 6543),
//                        new Product("戴森 V15 吸尘器", 4999.0, 5999.0, "🧹", 4321)
//                );
//                repo.saveAll(products);
//            }
        };
    }
}