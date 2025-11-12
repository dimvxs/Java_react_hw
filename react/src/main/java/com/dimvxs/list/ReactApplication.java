package com.dimvxs.list;

import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.dimvxs.list.model.User;
import com.dimvxs.list.repository.UserRepository;

@SpringBootApplication
public class ReactApplication {

	public static void main(String[] args) {
		SpringApplication.run(ReactApplication.class, args);
	}

}




@RestController
@CrossOrigin(origins = "http://localhost:5173")
class FormController {
	
	@Autowired
	private UserRepository userRepository;

    @PostMapping("/api/submit")
    public String submitContact(@RequestBody Map<String, String> data) {
        System.out.println("Контактная форма:");
        data.forEach((k, v) -> System.out.println(k + ": " + v));
        return "Данные контактной формы получены!";
    }

    @PostMapping("/api/login")
    public String login(@RequestBody User user) {
        System.out.println("Форма логина:");
        String password = user.getPassword();
        Optional<User> existingUser = userRepository.findUserByEmail(user.getEmail());
        if(existingUser.isPresent()) {
        if(existingUser.get().getPassword().equals(user.getPassword()))
        {
        	return "вход выполнен успешно";
        }
        else
        {
        	return "неверный пароль";
        }
        
       
        } 
        else {
        	return "пользователь не найден";
        }
    }

    @PostMapping("/api/register")
    public String register(@RequestBody User user) {
        System.out.println("Форма регистрации:");
        userRepository.save(user);
        return "Данные регистрации получены!";
    }
}
