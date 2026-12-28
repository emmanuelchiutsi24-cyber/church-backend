package com.church.church_backend;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface GalleryRepository extends JpaRepository<GalleryImage, Long> {
    List<GalleryImage> findByScopeAndParishIdOrderByUploadedAtDesc(String scope, Long parishId);
    List<GalleryImage> findByScopeOrderByUploadedAtDesc(String scope);
}