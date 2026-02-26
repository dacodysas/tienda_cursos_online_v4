import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../modules/auth/service/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {
  

  user:any = null; 
  email:any = null;  
  
  constructor(
    public authService: AuthService,    
  ){

  }

  ngOnInit(): void{
    console.log(this.authService.user);    
    this.user = this.authService.user;
  }

  logout(){
    this.authService.logout();
  }
  

}
