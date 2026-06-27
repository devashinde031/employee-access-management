package com.company.employeeaccessmanagement.service;

import com.company.employeeaccessmanagement.entity.User;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

@Service
public class JwtService {

    private static final String SECRET =
            "EmployeeAccessManagementJwtSecretKey2026Secure123456";

    private static SecretKey getSignKey() {
        return Keys.hmacShaKeyFor(
                SECRET.getBytes(StandardCharsets.UTF_8)
        );
    }

    // Existing token generation
    public String generateToken(User user) {

        return Jwts.builder()
                .subject(user.getEmail())
                .claim("role", user.getRole().name())
                .claim("name", user.getName())
                .issuedAt(new Date())
                .expiration(
                        new Date(
                                System.currentTimeMillis()
                                        + 86400000
                        )
                )
                .signWith(getSignKey())
                .compact();
    }

    // Access Token (15 minutes)
    public static String generateAccessToken(
            String email,
            String role) {

        return Jwts.builder()
                .subject(email)
                .claim("role", role)
                .issuedAt(new Date())
                .expiration(
                        new Date(
                                System.currentTimeMillis()
                                        + (1000L * 60 * 15)
                        )
                )
                .signWith(getSignKey())
                .compact();
    }

    // Refresh Token (7 days)
    public String generateRefreshToken(
            String email) {

        return Jwts.builder()
                .subject(email)
                .issuedAt(new Date())
                .expiration(
                        new Date(
                                System.currentTimeMillis()
                                        + (1000L * 60 * 60 * 24 * 7)
                        )
                )
                .signWith(getSignKey())
                .compact();
    }

    // Extract Email
    public static String extractUsername(
            String token) {

        return Jwts.parser()
                .verifyWith(getSignKey())
                .build()
                .parseSignedClaims(token)
                .getPayload()
                .getSubject();
    }

    // Validate Token
    public boolean isTokenValid(
            String token,
            String email) {

        return extractUsername(token)
                .equals(email);
    }
}