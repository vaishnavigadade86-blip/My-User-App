import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { UserService } from '../user.service';

@Component({
  selector: 'app-adduser',
  imports: [CommonModule,RouterModule,FormsModule],
  templateUrl: './adduser.component.html',
  styleUrl: './adduser.component.css'
})
export class AdduserComponent
{
  user: any = { name: '', city: '' };

  constructor(private userService: UserService, private router: Router) {}

  onSubmit(): void {
    this.userService.addUser(this.user).subscribe(() => {
      alert('User added successfully!');
      this.router.navigate(['/users']);
    });
  }

}
