package com.example.trianglecalculator.repository;

import com.example.trianglecalculator.model.Triangle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TriangleRepository extends JpaRepository<Triangle, Long> {
    List<Triangle> findAllByOrderByCreatedAtDesc();
}
