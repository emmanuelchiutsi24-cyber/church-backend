package com.church.church_backend;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ParishDocumentRepository extends JpaRepository<ParishDocument, Long> {
    List<ParishDocument> findByParishIdOrderByPublishedAtDesc(Long parishId);
    Optional<ParishDocument> findByDocumentUrl(String documentUrl);
}