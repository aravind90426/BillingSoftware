package com.aravind.BillingSoftware.service;

import com.aravind.BillingSoftware.io.request.ItemRequest;
import com.aravind.BillingSoftware.io.response.ItemResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface ItemService {

    ItemResponse add(ItemRequest itemRequest, MultipartFile file) ;

    List<ItemResponse> fetchItems();

    void deleteItem(String itemId);
}
