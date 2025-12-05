package utez.edu.mx.backend.controller;

import org.springframework.stereotype.Service;

@Service
public class ImcService {
    public double ImcCalculator (double a, double b){
        return a/(b*b);
    }
}
