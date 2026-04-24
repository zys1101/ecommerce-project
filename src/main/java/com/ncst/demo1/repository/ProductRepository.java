package com.ncst.demo1.repository;
import com.ncst.demo1.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
public interface ProductRepository extends JpaRepository<Product, Long> {}