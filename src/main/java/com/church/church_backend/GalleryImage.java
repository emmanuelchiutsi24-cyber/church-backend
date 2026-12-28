package com.church.church_backend;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

@Entity
@Table(name = "gallery_images")
public class GalleryImage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String fileName;
    private String fileUrl;
    private LocalDateTime uploadedAt;

    private Long parishId;
    private String parishName;
    private String scope = "ARCHDIOCESE";
    private String uploadedBy;

    public GalleryImage() {}

    public GalleryImage(String title, String fileName, String fileUrl) {
        this.title = title;
        this.fileName = fileName;
        this.fileUrl = fileUrl;
    }

    @PrePersist
    protected void onCreate() {
        this.uploadedAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getFileName() { return fileName; }
    public void setFileName(String fileName) { this.fileName = fileName; }

    public String getFileUrl() { return fileUrl; }
    public void setFileUrl(String fileUrl) { this.fileUrl = fileUrl; }

    public LocalDateTime getUploadedAt() { return uploadedAt; }
    public void setUploadedAt(LocalDateTime uploadedAt) { this.uploadedAt = uploadedAt; }

    public Long getParishId() { return parishId; }
    public void setParishId(Long parishId) { this.parishId = parishId; }

    public String getParishName() { return parishName; }
    public void setParishName(String parishName) { this.parishName = parishName; }

    public String getScope() { return scope; }
    public void setScope(String scope) { this.scope = scope; }

    public String getUploadedBy() { return uploadedBy; }
    public void setUploadedBy(String uploadedBy) { this.uploadedBy = uploadedBy; }
}