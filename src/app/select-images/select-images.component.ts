import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-select-images',
  templateUrl: './select-images.component.html',
  styleUrls: ['./select-images.component.css']
})
export class SelectImagesComponent {
  urls = new Array<string>();
  selectFiles(event:any) {
    // this.urls = [];
    let files = event.target.files;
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
    console.log(this.urls);
   
    }
  }



