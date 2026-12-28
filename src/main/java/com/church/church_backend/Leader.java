
package com.church.church_backend;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

@Entity
@Table(name = "church_leaders")
public class Leader {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Personal information
    private String name;

    @Column(length = 150)
    private String role;

    // Organisation
    @Column(length = 150)
    private String deanery;

    @Column(length = 150)
    private String parish;

    @Column(length = 30)
    private String scope = "ARCHDIOCESE";

    @Column(length = 3000)
    private String bio;

    // Leadership history
    private Integer startYear;

    private Integer endYear;

    @Column(length = 30)
    private String status = "UNCLASSIFIED";

    @Column(length = 3000)
    private String achievements;

    // Profile photograph
    private String photoFileName;

    private String photoUrl;

    // Video and sermon information
    private String videoFileName;

    private String videoUrl;

    private String sermonTitle;

    // Record creation date
    private LocalDateTime createdAt;

    public Leader() {
    }

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    // Getters and Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getDeanery() {
        return deanery;
    }

    public void setDeanery(String deanery) {
        this.deanery = deanery;
    }

    public String getParish() {
        return parish;
    }

    public void setParish(String parish) {
        this.parish = parish;
    }

    public String getScope() {
        return scope;
    }

    public void setScope(String scope) {
        this.scope = scope;
    }

    public String getBio() {
        return bio;
    }

    public void setBio(String bio) {
        this.bio = bio;
    }

    public Integer getStartYear() {
        return startYear;
    }

    public void setStartYear(Integer startYear) {
        this.startYear = startYear;
    }

    public Integer getEndYear() {
        return endYear;
    }

    public void setEndYear(Integer endYear) {
        this.endYear = endYear;
    }

    public String getStatus() {
        return status == null ? "UNCLASSIFIED" : status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getAchievements() {
        return achievements;
    }

    public void setAchievements(String achievements) {
        this.achievements = achievements;
    }

    public String getPhotoFileName() {
        return photoFileName;
    }

    public void setPhotoFileName(String photoFileName) {
        this.photoFileName = photoFileName;
    }

    public String getPhotoUrl() {
        return photoUrl;
    }

    public void setPhotoUrl(String photoUrl) {
        this.photoUrl = photoUrl;
    }

    public String getVideoFileName() {
        return videoFileName;
    }

    public void setVideoFileName(String videoFileName) {
        this.videoFileName = videoFileName;
    }

    public String getVideoUrl() {
        return videoUrl;
    }

    public void setVideoUrl(String videoUrl) {
        this.videoUrl = videoUrl;
    }

    public String getSermonTitle() {
        return sermonTitle;
    }

    public void setSermonTitle(String sermonTitle) {
        this.sermonTitle = sermonTitle;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
