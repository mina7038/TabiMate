package com.tabimate.backend.user.repository;

import com.tabimate.backend.user.entity.Provider;
import com.tabimate.backend.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    Optional<User> findByProviderAndProviderId(Provider provider, String providerId);

    @Query("""
    select u
    from User u
    left join fetch u.interests
    where u.email = :email
    """)
    Optional<User> findByEmailWithInterests(String email);

    @Query("""
    select u
    from User u
    left join fetch u.interests
    where u.id = :id
    """)
    Optional<User> findByIdWithInterests(Long id);
}