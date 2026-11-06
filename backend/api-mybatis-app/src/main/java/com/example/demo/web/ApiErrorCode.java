package com.example.demo.web;

import java.lang.annotation.ElementType;
import java.lang.annotation.Repeatable;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/**
 * 이 메서드에서 나는 업무 오류. 같은 메서드에 여러 개 달 수 있다.
 * HTTP는 400 또는 500. 공통 404, 405, 415, 처리하지 않은 500은 여기 넣지 않는다.
 */
@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
@Repeatable(ApiErrorCodes.class)
public @interface ApiErrorCode {

    int status() default 400;

    String code();

    String message();
}
