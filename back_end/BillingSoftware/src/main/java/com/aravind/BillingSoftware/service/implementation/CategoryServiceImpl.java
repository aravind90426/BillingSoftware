package com.aravind.BillingSoftware.service.implementation;

import com.aravind.BillingSoftware.entity.CategoryEntity;
import com.aravind.BillingSoftware.io.request.CategoryRequest;
import com.aravind.BillingSoftware.io.response.CategoryResponse;
import com.aravind.BillingSoftware.repository.CategoryRepository;
import com.aravind.BillingSoftware.repository.ItemRepository;
import com.aravind.BillingSoftware.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CategoryServiceImpl implements CategoryService {
    private final CategoryRepository categoryRepository;
    private final FileUploadServiceImpl fileUploadService;
    private final ItemRepository itemRepository;
    @Override
    public CategoryResponse add(CategoryRequest request, MultipartFile file) {
        String imgUrl = fileUploadService.uploadFile(file);
        CategoryEntity category = convertToEntity(request);
        category.setImgUrl(imgUrl);
        category = categoryRepository.save(category);
       return convertToResponse(category);
       
    }

    @Override
    public List<CategoryResponse> read() {

      return   categoryRepository.findAll()
                .stream()
                .map(categoryEntity -> convertToResponse(categoryEntity))
                .collect(Collectors.toList());

    }

    @Override
    public void delete(String categoryId) {
        CategoryEntity existingCategory = categoryRepository.findByCategoryId(categoryId)
                .orElseThrow(()->new RuntimeException("Category not found "+ categoryId));
        fileUploadService.deleteFile(existingCategory.getImgUrl());
        categoryRepository.delete(existingCategory);
    }

    private CategoryResponse convertToResponse(CategoryEntity category) {
       Integer itemCount = itemRepository.countByCategoryId(category.getId());
        return CategoryResponse.builder()
                .categoryId(category.getCategoryId())
                .name(category.getName())
                .description(category.getDescription())
                .bgColor(category.getBgColor())
                .imgUrl(category.getImgUrl())
                .createdAt(category.getCreatedAt())
                .updatedAt(category.getUpdatedAt())
                .itemsCount(itemCount)
                .build();
    }

    private CategoryEntity convertToEntity(CategoryRequest request) {
        return CategoryEntity.builder()
                .categoryId(UUID.randomUUID().toString())
                .name(request.getName())
                .description(request.getDescription())
                .bgColor(request.getBgColor())
                .build();
    }
}
