package com.aravind.BillingSoftware.controller;

import com.aravind.BillingSoftware.io.request.ItemRequest;
import com.aravind.BillingSoftware.io.response.ItemResponse;
import com.aravind.BillingSoftware.service.ItemService;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class ItemController {
    private final ItemService itemService;
    private final ObjectMapper objectMapper;

    @ResponseStatus(HttpStatus.CREATED)
    @PostMapping("/admin/items")
    public ItemResponse addItem(@RequestPart("item")  String itemString,@RequestPart("file") MultipartFile file) {
        ObjectMapper mapper = new ObjectMapper();
        ItemRequest itemRequest = null;
        try{
          itemRequest=   objectMapper.readValue(itemString,ItemRequest.class);
          return  itemService.add(itemRequest,file);
        }
        catch(Exception e){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Error occured while processing in the Json "+e.getMessage());
        }
    }

    @GetMapping("/items")
    public List<ItemResponse> getAllItems() {
        return itemService.fetchItems();
    }

    @ResponseStatus(HttpStatus.NO_CONTENT)
    @DeleteMapping("/admin/items/{itemId}")
    public void removeItem(@PathVariable String itemId){
   try{
       itemService.deleteItem(itemId);
   }
   catch(Exception e){
       throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Item Not Found "+e.getMessage());
   }
    }
}
