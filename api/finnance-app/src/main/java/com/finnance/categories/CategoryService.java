package com.finnance.categories;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CategoryService {

    private final CategoryRepository repository;

    public CategoryService (CategoryRepository repository){
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<CategoryResponse> listAllDefaultCategories(){
        return repository.findByUserIdIsNullOrderByTypeAscNameAsc()
            .stream()
            .map(CategoryResponse::from)
            .toList();
    }
}

