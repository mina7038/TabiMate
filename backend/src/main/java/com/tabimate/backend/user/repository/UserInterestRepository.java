package com.tabimate.backend.user.repository;

import com.tabimate.backend.user.entity.User;
import com.tabimate.backend.user.entity.UserInterest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;

public interface UserInterestRepository extends JpaRepository<UserInterest, Long> {


}