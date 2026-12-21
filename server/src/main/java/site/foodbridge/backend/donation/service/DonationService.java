package site.foodbridge.backend.donation.service;

import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.foodbridge.backend.common.exception.BusinessException;
import site.foodbridge.backend.common.exception.ResourceNotFoundException;
import site.foodbridge.backend.common.storage.FileStorageService;
import site.foodbridge.backend.common.storage.StoredFile;
import site.foodbridge.backend.donation.dto.DonationFormDTO;
import site.foodbridge.backend.donation.dto.DonationResponseDTO;
import site.foodbridge.backend.donation.model.Donation;
import site.foodbridge.backend.donation.repository.DonationRepository;
import site.foodbridge.backend.donationrequest.model.DonationRequestStatus;
import site.foodbridge.backend.donationrequest.repository.DonationRequestRepository;
import site.foodbridge.backend.donor.model.Donor;
import site.foodbridge.backend.donor.repository.DonorRepository;

@Service
@RequiredArgsConstructor
public class DonationService {

    private static final String IMAGE_FOLDER = "donations";
    private static final int MINIMUM_MANUFACTURING_YEAR = 2010;

    private final DonationRepository donationRepository;
    private final DonationRequestRepository donationRequestRepository;
    private final DonorRepository donorRepository;
    private final FileStorageService fileStorageService;

    @Transactional
    public DonationResponseDTO register(DonationFormDTO form) {
        Donor donor = donorRepository.findById(form.donorId())
                .orElseThrow(() -> new ResourceNotFoundException("Doador não encontrado."));
        validateDates(form);

        Donation donation = new Donation();
        applyForm(form, donation);
        donation.setDonor(donor);
        donation.setAvailable(true);

        String imagePath = fileStorageService.storeIfPresent(form.image(), IMAGE_FOLDER);
        donation.setImagePath(imagePath);

        Donation savedDonation = fileStorageService.discardOnFailure(
                imagePath, () -> donationRepository.saveAndFlush(donation));
        return DonationResponseDTO.from(savedDonation);
    }

    @Transactional(readOnly = true)
    public List<DonationResponseDTO> findAll() {
        return donationRepository.findAll().stream().map(DonationResponseDTO::from).toList();
    }

    @Transactional(readOnly = true)
    public DonationResponseDTO findById(UUID id) {
        return DonationResponseDTO.from(getEntity(id));
    }

    @Transactional(readOnly = true)
    public List<DonationResponseDTO> findByDonor(UUID donorId) {
        return donationRepository.findByDonorId(donorId).stream().map(DonationResponseDTO::from).toList();
    }

    @Transactional(readOnly = true)
    public StoredFile loadImage(UUID id) {
        return fileStorageService.load(getEntity(id).getImagePath());
    }

    @Transactional
    public DonationResponseDTO update(UUID id, DonationFormDTO form) {
        Donation donation = getEntity(id);
        validateDates(form);
        applyForm(form, donation);

        String previousImagePath = donation.getImagePath();
        String newImagePath = fileStorageService.storeIfPresent(form.image(), IMAGE_FOLDER);

        if (newImagePath != null) {
            donation.setImagePath(newImagePath);
        }

        Donation savedDonation = fileStorageService.discardOnFailure(
                newImagePath, () -> donationRepository.saveAndFlush(donation));

        if (newImagePath != null) {
            fileStorageService.delete(previousImagePath);
        }

        return DonationResponseDTO.from(savedDonation);
    }

    @Transactional
    public void delete(UUID id) {
        Donation donation = getEntity(id);

        donationRequestRepository.findByDonationId(id).forEach(request -> {
            request.setDonation(null);

            if (request.getStatus() == DonationRequestStatus.PENDING) {
                request.setStatus(DonationRequestStatus.CANCELED);
            }
        });

        donationRepository.delete(donation);
        donationRepository.flush();
        fileStorageService.delete(donation.getImagePath());
    }

    public Donation getEntity(UUID id) {
        return donationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Doação não encontrada."));
    }

    private void applyForm(DonationFormDTO form, Donation donation) {
        donation.setTitle(form.title());
        donation.setManufacturingDate(form.manufacturingDate());
        donation.setExpirationDate(form.expirationDate());
        donation.setQuantity(form.quantity());
    }

    private void validateDates(DonationFormDTO form) {
        if (form.manufacturingDate().getYear() < MINIMUM_MANUFACTURING_YEAR) {
            throw new BusinessException("Data de fabricação deve ser de 2010 ou posterior.");
        }

        if (!form.expirationDate().isAfter(form.manufacturingDate())) {
            throw new BusinessException("Data de validade deve ser posterior à data de fabricação.");
        }
    }
}
