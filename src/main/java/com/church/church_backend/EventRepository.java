
package com.church.church_backend;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {

    // Get all events
    List<Event> findAllByOrderByEventDateAsc();

    // Get upcoming events
    List<Event> findByEventDateGreaterThanEqualOrderByEventDateAsc(
        LocalDateTime currentDate
    );

    // Get events by scope
    List<Event> findByScopeOrderByEventDateAsc(String scope);

    // Get upcoming events by scope
    List<Event> findByScopeAndEventDateGreaterThanEqualOrderByEventDateAsc(
        String scope,
        LocalDateTime currentDate
    );

    // Get events organised by parish name
    List<Event> findByScopeAndParishNameOrderByEventDateAsc(
        String scope,
        String parishName
    );

    // Get events belonging to a particular parish ID
    List<Event> findByScopeAndParishIdOrderByEventDateAsc(
        String scope,
        Long parishId
    );

    // Get upcoming events belonging to a particular parish ID
    List<Event> findByScopeAndParishIdAndEventDateGreaterThanEqualOrderByEventDateAsc(
        String scope,
        Long parishId,
        LocalDateTime currentDate
    );
}
