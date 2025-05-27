package site.foodbridge.food_bridge_backend.common.email.service;

import lombok.RequiredArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    public void sendEmail(String to, String subject, String body) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(to);
        message.setSubject(subject);
        message.setText(body);
        mailSender.send(message);
    }

    public void sendPasswordResetEmail(String to, String newPassword) {
        String subject = "Redefinição de Senha - FoodBridge";
        String body = "Olá!\n\nSua senha foi redefinida com sucesso.\n" +
                "Sua nova senha é: " + newPassword + "\n\n" +
                "Recomendamos que altere esta senha após o login.\n\nAtenciosamente,\nEquipe FoodBridge";
        sendEmail(to, subject, body);
    }

    public void sendDonationAcceptedEmail(String to, String nomeDoador, String detalhesDoacao) {
        String subject = "Solicitação de Doação Aceita!";
        String body = String.format(
                "Olá!\n\nSua solicitação de doação foi aceita pelo doador \"%s\"!\n\n" +
                        "Informações da doação:\n%s\n\n" +
                        "Agora, entre em contato com o doador para combinar a entrega ou retirada. A FoodBridge conclui aqui o processo.\n\n"
                        +
                        "Atenciosamente,\nEquipe FoodBridge",
                nomeDoador, detalhesDoacao);
        sendEmail(to, subject, body);
    }

    public void sendDonationRejectedEmail(String to, String nomeOrganizacao, String nomeDoador) {
        String subject = "Solicitação de Doação Negada";
        String body = String.format(
                "Olá %s,\n\nInfelizmente, sua solicitação de doação feita ao doador \"%s\" foi negada.\n" +
                        "Agradecemos seu interesse e encorajamos que continue buscando novas doações na plataforma.\n\n"
                        +
                        "Atenciosamente,\nEquipe FoodBridge",
                nomeOrganizacao, nomeDoador);
        sendEmail(to, subject, body);
    }
}