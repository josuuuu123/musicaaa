import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contacto',
  templateUrl: './contacto.page.html',
  styleUrls: ['./contacto.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterLink]
})
export class ContactoPage implements OnInit {

  isModalOpen = false;
  private audio?: HTMLAudioElement;
  isMuted = false;

  constructor() { }

  ngOnInit() {
  
    this.audio = new Audio('/assets/icon/Coqueta.mp3');
    this.audio.loop = true;
  }

  openModal() {
    this.isModalOpen = true;
    if (this.audio) {
      this.audio.play().catch(() => {
        
      });
    }
  }

  closeModal() {
    this.isModalOpen = false;
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.audio) {
      this.audio.muted = this.isMuted;
    }
  }

}

