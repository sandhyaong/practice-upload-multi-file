import { HttpEventType, HttpResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { ImgServiceService } from '../img-service.service';

@Component({
  selector: 'app-upload-images',
  templateUrl: './upload-images.component.html',
  styleUrls: ['./upload-images.component.css']
})
export class UploadImagesComponent {
  imgSelect!:FormGroup
  constructor(public fb : FormBuilder){
    this.imgSelect = this.fb.group({
      images :['',Validators.required]
    })
  }  
  urls = new Array<string>();
  selectFiles(event:any) {
    // this.urls = [];
    let files = event.target.files;
    console.log(this.imgSelect.get('images')?.value)
    if (files) {
      for (let file of files) {
        let reader = new FileReader();
        reader.onload = (e: any) => {
          this.urls.push(e.target.result);
        };
        reader.readAsDataURL(file);
      }
    }
  }
  
  uploadFiles(event:any){
    // console.log(this.urls);
    console.log(this.imgSelect.get('images')?.value)
    }
  }



