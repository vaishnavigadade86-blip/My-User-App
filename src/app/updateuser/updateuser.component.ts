import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UserService } from '../user.service';

@Component({
  selector: 'app-updateuser',
  imports: [CommonModule,RouterModule,FormsModule],
  templateUrl: './updateuser.component.html',
  styleUrl: './updateuser.component.css'
})
export class UpdateuserComponent 
{
 user: any = { name: '', city: '' };
  userId!: string;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.userId = this.route.snapshot.paramMap.get('id')!;
    this.userService.getUserById(this.userId).subscribe(data => this.user = data);
  }

  onSubmit(): void {
    this.userService.updateUser(this.userId, this.user).subscribe(() => {
      alert('User updated successfully!');
      this.router.navigate(['/users']);
    });
  }

}
