package com.aravind.BillingSoftware.service.implementation;

import com.aravind.BillingSoftware.entity.CategoryEntity;
import com.aravind.BillingSoftware.entity.ItemEntity;
import com.aravind.BillingSoftware.io.request.ItemRequest;
import com.aravind.BillingSoftware.io.response.ItemResponse;
import com.aravind.BillingSoftware.repository.CategoryRepository;
import com.aravind.BillingSoftware.repository.ItemRepository;
import com.aravind.BillingSoftware.service.FileUploadService;
import com.aravind.BillingSoftware.service.ItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ItemServiceImpl implements ItemService {

    private final FileUploadService fileUploadService;
    private final ItemRepository itemRepository;
    private final CategoryRepository categoryRepository;

    @Override
    public ItemResponse add(ItemRequest request, MultipartFile file) {
        String imgUrl = fileUploadService.uploadFile(file);
        ItemEntity newItem = convertToEntity(request);
       CategoryEntity existingCategory = categoryRepository.findByCategoryId(request.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found: " + request.getCategoryId()));

       newItem.setCategory(existingCategory);
       newItem.setImageUrl(imgUrl);
       newItem =  itemRepository.save(newItem);

        return convertToResponse(newItem);
    }

    private ItemResponse convertToResponse(ItemEntity newItem) {
        return ItemResponse.builder()
                .itemId(newItem.getItemId())
                .name(newItem.getName())
                .description(newItem.getDescription())
                .price(newItem.getPrice())
                .imageUrl(newItem.getImageUrl())
                .categoryId(newItem.getCategory().getCategoryId())
                .categoryName(newItem.getCategory().getName())
                .createdAt(newItem.getCreatedAt())
                .updatedAt(newItem.getUpdatedAt())
                .build();
    }

    private ItemEntity convertToEntity(ItemRequest request) {
        return ItemEntity.builder()
                .itemId(UUID.randomUUID().toString())
                .name(request.getName())
                .description(request.getDescription())
                .price(request.getPrice())
                .build();

    }

    @Override
    public List<ItemResponse> fetchItems() {
        return itemRepository.findAll()
                .stream()
                .map(item -> convertToResponse(item))
                .collect(Collectors.toList());
    }

    @Override
    public void deleteItem(String itemId) {

        ItemEntity exItem =  itemRepository.findByItemId(itemId)
                .orElseThrow(() -> new RuntimeException("Item not found: " + itemId));
      boolean isFileDelete=  fileUploadService.deleteFile(exItem.getImageUrl());
      if(isFileDelete){
          itemRepository.delete(exItem);
      }
      else
          throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "File not deleted");
    }
}
