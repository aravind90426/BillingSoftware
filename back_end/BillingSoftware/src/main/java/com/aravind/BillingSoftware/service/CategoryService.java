package com.aravind.BillingSoftware.service;

import com.aravind.BillingSoftware.io.request.CategoryRequest;
import com.aravind.BillingSoftware.io.response.CategoryResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface CategoryService {

   CategoryResponse add(CategoryRequest request, MultipartFile file);
     List<CategoryResponse> read();
     void delete(String categoryId);
}
