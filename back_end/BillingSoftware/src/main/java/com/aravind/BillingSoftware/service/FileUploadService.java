package com.aravind.BillingSoftware.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.multipart.MultipartFile;

public interface FileUploadService {


    String uploadFile(MultipartFile file);
    boolean deleteFile(String imgUrl);
}
