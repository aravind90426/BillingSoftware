package com.aravind.BillingSoftware.io.request;

import jakarta.persistence.Column;
import lombok.Builder;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.sql.Timestamp;

@Builder
@Data
public class CategoryRequest {

    private String name;
    private String description;
    private String bgColor;

}
