package com.company.employeeaccessmanagement.service;

import com.company.employeeaccessmanagement.Repository.UserRepository;
import com.company.employeeaccessmanagement.entity.Role;
import com.company.employeeaccessmanagement.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CustomOAuth2UserService
        extends DefaultOAuth2UserService {

    private final UserRepository userRepository;

    @Override
    public OAuth2User loadUser(
            OAuth2UserRequest userRequest)
            throws OAuth2AuthenticationException {

        OAuth2User oauthUser =
                super.loadUser(userRequest);

        String email =
                oauthUser.getAttribute("email");

        String name =
                oauthUser.getAttribute("name");

        userRepository.findByEmail(email)
                .orElseGet(() -> {

                    User user = new User();

                    user.setEmail(email);
                    user.setName(name);
                    user.setProvider("GOOGLE");
                    // default role
                    user.setRole(Role.valueOf("EMPLOYEE"));

                    return userRepository.save(user);
                });

        return oauthUser;
    }
}
