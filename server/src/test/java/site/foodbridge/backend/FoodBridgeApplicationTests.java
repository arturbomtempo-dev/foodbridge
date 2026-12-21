package site.foodbridge.backend;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.time.LocalDate;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMultipartHttpServletRequestBuilder;

@SpringBootTest
@AutoConfigureMockMvc
class FoodBridgeApplicationTests {

    private static final String PASSWORD = "Senha@123";

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private JavaMailSender mailSender;

    @Test
    void completeDonationFlow() throws Exception {
        String donorId = registerDonor("donor@foodbridge.test", "11222333000181");
        String organizationId = registerOrganization("organization@foodbridge.test", "44555666000172");

        String token = login("donor@foodbridge.test", "DONOR");
        assertThat(token).endsWith("-ROLE_DONOR");

        mockMvc.perform(get("/donors/email/{email}", "donor@foodbridge.test"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(donorId))
                .andExpect(jsonPath("$.companyName").value("Mercado Bom Preço"))
                .andExpect(jsonPath("$.password").doesNotExist());

        mockMvc.perform(get("/donors/{id}/logo", donorId))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.IMAGE_PNG));

        String donationId = registerDonation(donorId);

        mockMvc.perform(get("/donations/{id}/image", donationId)).andExpect(status().isOk());

        String requestId = readId(mockMvc.perform(post("/donation-requests")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("donationId", donationId, "organizationId", organizationId))))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("PENDING"))
                .andReturn().getResponse().getContentAsString());

        mockMvc.perform(get("/donations/{id}", donationId))
                .andExpect(jsonPath("$.available").value(false))
                .andExpect(jsonPath("$.organizationId").value(organizationId));

        mockMvc.perform(get("/donation-requests/donor/{id}", donorId))
                .andExpect(jsonPath("$[0].id").value(requestId))
                .andExpect(jsonPath("$[0].organizationId").value(organizationId));

        mockMvc.perform(patch("/donation-requests/{id}/accept", requestId)).andExpect(status().isNoContent());
        mockMvc.perform(patch("/donation-requests/{id}/reject", requestId)).andExpect(status().isBadRequest());

        mockMvc.perform(get("/donation-requests/organization/{id}", organizationId))
                .andExpect(jsonPath("$[0].status").value("ACCEPTED"));

        String evaluation = json(Map.of(
                "donorId", donorId,
                "organizationId", organizationId,
                "rating", 4,
                "feedback", "Ótima parceria"));

        mockMvc.perform(post("/evaluations").contentType(MediaType.APPLICATION_JSON).content(evaluation))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.organizationName").value("Instituto Esperança"));
        mockMvc.perform(post("/evaluations").contentType(MediaType.APPLICATION_JSON).content(evaluation))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.message").value("Você já avaliou este doador."));

        mockMvc.perform(get("/donors/{id}/metrics", donorId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.satisfactionRate").value(4.0))
                .andExpect(jsonPath("$.benefitedOrganizations").value(1))
                .andExpect(jsonPath("$.causePercentages[0].cause").value("HUMAN_RIGHTS"))
                .andExpect(jsonPath("$.causePercentages[0].percentage").value(100.0));
    }

    @Test
    void rejectingRequestReleasesDonation() throws Exception {
        String donorId = registerDonor("reject-donor@foodbridge.test", "11222333000262");
        String organizationId = registerOrganization("reject-organization@foodbridge.test", "44555666000253");
        String donationId = registerDonation(donorId);

        String requestId = readId(mockMvc.perform(post("/donation-requests")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("donationId", donationId, "organizationId", organizationId))))
                .andReturn().getResponse().getContentAsString());

        mockMvc.perform(patch("/donation-requests/{id}/reject", requestId)).andExpect(status().isNoContent());

        mockMvc.perform(get("/donations/{id}", donationId))
                .andExpect(jsonPath("$.available").value(true))
                .andExpect(jsonPath("$.organizationId").doesNotExist());
        mockMvc.perform(get("/donation-requests/donor/{id}", donorId))
                .andExpect(jsonPath("$[0].status").value("REJECTED"));
    }

    @Test
    void rejectsInvalidCredentialsAndDuplicatedAccounts() throws Exception {
        registerDonor("duplicate@foodbridge.test", "11222333000343");

        mockMvc.perform(post("/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("email", "duplicate@foodbridge.test", "password", "wrong", "type", "DONOR"))))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(donorForm("duplicate@foodbridge.test", "11222333000343"))
                .andExpect(status().isConflict());

        mockMvc.perform(get("/donors/email/{email}", "missing@foodbridge.test"))
                .andExpect(status().isNotFound());
    }

    @Test
    void updatesProfileWithoutChangingPassword() throws Exception {
        String donorId = registerDonor("update@foodbridge.test", "11222333000424");

        MockMultipartHttpServletRequestBuilder update = multipart("/donors/{id}", donorId);
        update.with(request -> {
            request.setMethod("PUT");
            return request;
        });

        mockMvc.perform(withCompanyFields(update, "update@foodbridge.test", "11222333000424")
                .param("companyName", "Novo Nome")
                .param("password", ""))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.companyName").value("Novo Nome"));

        login("update@foodbridge.test", "DONOR");
    }

    private String registerDonor(String email, String cnpj) throws Exception {
        return readId(mockMvc.perform(donorForm(email, cnpj))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString());
    }

    private MockMultipartHttpServletRequestBuilder donorForm(String email, String cnpj) {
        MockMultipartHttpServletRequestBuilder request = multipart("/donors").file(image("logo"));
        withCompanyFields(request, email, cnpj).param("companyName", "Mercado Bom Preço").param("password", PASSWORD);
        return request;
    }

    private String registerOrganization(String email, String cnpj) throws Exception {
        MockMultipartHttpServletRequestBuilder request = multipart("/organizations");
        withCompanyFields(request, email, cnpj)
                .param("organizationName", "Instituto Esperança")
                .param("foundingYear", "1998")
                .param("cause", "HUMAN_RIGHTS")
                .param("password", PASSWORD);

        return readId(mockMvc.perform(request)
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.cause").value("HUMAN_RIGHTS"))
                .andReturn().getResponse().getContentAsString());
    }

    private String registerDonation(String donorId) throws Exception {
        LocalDate today = LocalDate.now();

        return readId(mockMvc.perform(multipart("/donations")
                .file(image("image"))
                .param("title", "Cestas básicas")
                .param("manufacturingDate", today.minusDays(10).toString())
                .param("expirationDate", today.plusMonths(6).toString())
                .param("quantity", "20")
                .param("donorId", donorId))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.available").value(true))
                .andReturn().getResponse().getContentAsString());
    }

    private MockMultipartHttpServletRequestBuilder withCompanyFields(
            MockMultipartHttpServletRequestBuilder request, String email, String cnpj) {
        request.param("responsibleName", "Maria Silva")
                .param("cnpj", cnpj)
                .param("phone", "31999998888")
                .param("email", email)
                .param("cep", "30140071")
                .param("street", "Rua da Bahia, 100")
                .param("complement", "Sala 2")
                .param("neighborhood", "Centro")
                .param("city", "Belo Horizonte");
        return request;
    }

    private String login(String email, String type) throws Exception {
        String response = mockMvc.perform(post("/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json(Map.of("email", email, "password", PASSWORD, "type", type))))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString();
        return objectMapper.readTree(response).get("token").asText();
    }

    private MockMultipartFile image(String name) {
        return new MockMultipartFile(name, "picture.png", MediaType.IMAGE_PNG_VALUE, new byte[] { 1, 2, 3 });
    }

    private String json(Object value) throws Exception {
        return objectMapper.writeValueAsString(value);
    }

    private String readId(String response) throws Exception {
        JsonNode node = objectMapper.readTree(response);
        return node.get("id").asText();
    }
}
