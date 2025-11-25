package com.example.trianglecalculator.service;

import com.example.trianglecalculator.model.Triangle;
import com.example.trianglecalculator.repository.TriangleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TriangleService {

    private final TriangleRepository triangleRepository;

    @Autowired
    public TriangleService(TriangleRepository triangleRepository) {
        this.triangleRepository = triangleRepository;
    }

    public Triangle calculateAndSave(double sideLength) {
        double area = calculateArea(sideLength);
        double perimeter = calculatePerimeter(sideLength);
        
        Triangle triangle = new Triangle();
        triangle.setSideLength(sideLength);
        triangle.setArea(area);
        triangle.setPerimeter(perimeter);
        
        return triangleRepository.save(triangle);
    }
    
    public List<Triangle> getAllTriangles() {
        return triangleRepository.findAllByOrderByCreatedAtDesc();
    }
    
    private double calculateArea(double side) {
        return (Math.sqrt(3) / 4) * Math.pow(side, 2);
    }
    
    private double calculatePerimeter(double side) {
        return 3 * side;
    }
}
