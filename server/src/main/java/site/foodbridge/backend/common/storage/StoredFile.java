package site.foodbridge.backend.common.storage;

import org.springframework.core.io.Resource;
import org.springframework.http.MediaType;

public record StoredFile(Resource resource, MediaType mediaType) {
}
