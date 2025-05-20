package site.foodbridge.food_bridge_backend.auth.service;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    public void sendPasswordResetEmail(String to, String newPassword) {
        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(to);
        message.setSubject("Redefinição de Senha - FoodBridge");
        message.setText("Olá!\n\nSua senha foi redefinida com sucesso.\n" +
                "Sua nova senha é: " + newPassword + "\n\n" +
                "Recomendamos que altere esta senha após o login.\n\nAtenciosamente,\nEquipe FoodBridge");

        mailSender.send(message);
    }
}
