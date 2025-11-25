package com.example.trianglecalculator.controller;

import com.example.trianglecalculator.model.Triangle;
import com.example.trianglecalculator.service.TriangleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Controller
@RequestMapping("/")
public class TriangleController {

    private final TriangleService triangleService;

    @Autowired
    public TriangleController(TriangleService triangleService) {
        this.triangleService = triangleService;
    }

    @GetMapping
    public String showCalculator(Model model) {
        model.addAttribute("triangle", new Triangle());
        return "index";
    }

    @PostMapping("/calculate")
    @ResponseBody
    public ResponseEntity<Triangle> calculateTriangle(@RequestParam("sideLength") double sideLength) {
        if (sideLength <= 0) {
            return ResponseEntity.badRequest().build();
        }
        Triangle triangle = triangleService.calculateAndSave(sideLength);
        return ResponseEntity.ok(triangle);
    }

    @GetMapping("/history")
    @ResponseBody
    public ResponseEntity<List<Triangle>> getHistory() {
        return ResponseEntity.ok(triangleService.getAllTriangles());
    }
}
