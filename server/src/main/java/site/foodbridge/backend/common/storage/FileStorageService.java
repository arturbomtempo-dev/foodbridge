package site.foodbridge.backend.common.storage;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;
import java.util.function.Supplier;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.FileSystemResource;
import org.springframework.http.MediaType;
import org.springframework.http.MediaTypeFactory;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;
import site.foodbridge.backend.common.exception.ResourceNotFoundException;
import site.foodbridge.backend.common.exception.StorageException;

@Slf4j
@Service
public class FileStorageService {

    private final Path rootLocation;

    public FileStorageService(StorageProperties properties) {
        this.rootLocation = Paths.get(properties.uploadDir()).toAbsolutePath().normalize();
    }

    public String store(MultipartFile file, String folder) {
        String extension = StringUtils.getFilenameExtension(file.getOriginalFilename());
        String filename = UUID.randomUUID() + (extension == null ? "" : "." + extension.toLowerCase());
        String relativePath = folder + "/" + filename;
        Path target = resolve(relativePath);

        try (InputStream inputStream = file.getInputStream()) {
            Files.createDirectories(target.getParent());
            Files.copy(inputStream, target, StandardCopyOption.REPLACE_EXISTING);
            return relativePath;
        } catch (IOException exception) {
            throw new StorageException("Could not store file " + relativePath, exception);
        }
    }

    public String storeIfPresent(MultipartFile file, String folder) {
        return file == null || file.isEmpty() ? null : store(file, folder);
    }

    public <T> T discardOnFailure(String storedPath, Supplier<T> action) {
        try {
            return action.get();
        } catch (RuntimeException exception) {
            delete(storedPath);
            throw exception;
        }
    }

    public StoredFile load(String relativePath) {
        if (!StringUtils.hasText(relativePath)) {
            throw new ResourceNotFoundException("Arquivo não encontrado.");
        }

        Path path = resolve(relativePath);

        if (!Files.isRegularFile(path)) {
            throw new ResourceNotFoundException("Arquivo não encontrado.");
        }

        MediaType mediaType = MediaTypeFactory.getMediaType(path.getFileName().toString())
                .orElse(MediaType.APPLICATION_OCTET_STREAM);
        return new StoredFile(new FileSystemResource(path), mediaType);
    }

    public void delete(String relativePath) {
        if (!StringUtils.hasText(relativePath)) {
            return;
        }

        try {
            Files.deleteIfExists(resolve(relativePath));
        } catch (IOException exception) {
            log.warn("Could not delete file {}: {}", relativePath, exception.getMessage());
        }
    }

    private Path resolve(String relativePath) {
        Path path = rootLocation.resolve(relativePath).normalize();

        if (!path.startsWith(rootLocation)) {
            throw new ResourceNotFoundException("Arquivo não encontrado.");
        }

        return path;
    }
}
