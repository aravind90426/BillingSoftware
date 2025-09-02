package com.aravind.BillingSoftware.service.implementation;

import com.aravind.BillingSoftware.service.FileUploadService;
import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.util.Map;
import java.util.UUID;

@Service
public class FileUploadServiceImpl implements FileUploadService {

    private final Cloudinary cloudinary;

    public FileUploadServiceImpl(Cloudinary cloudinary) {
        this.cloudinary = cloudinary;
    }

    @Override
    public String uploadFile(MultipartFile file) {
        try {
            String fileName = UUID.randomUUID().toString();

            Map uploadResult = cloudinary.uploader().upload(
                    file.getBytes(),
                    ObjectUtils.asMap(
                            "public_id", "my_uploads/" + fileName, // put inside folder
                            "resource_type", "auto" // auto-detects image, video, pdf etc.
                    )
            );

            // return public URL
            return uploadResult.get("secure_url").toString();

        } catch (IOException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,
                    "Error uploading file to Cloudinary: " + e.getMessage(), e);
        }
    }

    @Override
    public boolean deleteFile(String fileUrl) {
        try {
            // convert fileUrl -> publicId (Cloudinary requires publicId)
            String publicId = extractPublicId(fileUrl);

            Map result = cloudinary.uploader().destroy(publicId, ObjectUtils.emptyMap());

            return "ok".equals(result.get("result"));

        } catch (IOException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,
                    "Error deleting file from Cloudinary: " + e.getMessage(), e);
        }
    }

    // helper method: extract publicId from URL
    private String extractPublicId(String fileUrl) {
        // Example URL:
        // https://res.cloudinary.com/dqr51bdky/image/upload/v1693404041/my_uploads/abc123.jpg
        String[] parts = fileUrl.split("/");
        String filename = parts[parts.length - 1]; // abc123.jpg
        String folder = parts[parts.length - 2];   // my_uploads
        return folder + "/" + filename.substring(0, filename.lastIndexOf("."));
    }
}
