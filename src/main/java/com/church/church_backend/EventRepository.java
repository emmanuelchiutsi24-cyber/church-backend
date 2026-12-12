
package com.church.church_backend;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {

    // Get all events, earliest first
    List<Event> findAllByOrderByEventDateAsc();

    // Get upcoming events only, earliest first
    List<Event> findByEventDateGreaterThanEqualOrderByEventDateAsc(
        LocalDateTime currentDate
    );
}
