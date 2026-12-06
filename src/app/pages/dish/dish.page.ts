import { Component } from '@angular/core';
import { MenuService } from '../../services/menu.service';
import { ActivatedRoute } from '@angular/router';
import { Dish } from '../../models/dish.model';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonContent, IonFooter, IonButton, IonImg } from '@ionic/angular';
import { CurrencyPipe } from '@angular/common';


@Component({
  imports: [CurrencyPipe,IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonContent, IonFooter, IonButton, IonImg],
  selector: 'app-dish',
  styleUrl: './dish.page.scss',
  templateUrl: './dish.page.html',
})
export class DishPage {

  constructor(private menuService: MenuService ,private route: ActivatedRoute){
  }

  dish: Dish = {} as Dish;
  selectedDishId:number=0;
  selectedRestaurant:number=0;
  restaurantName : string = '';
  srcImage:string='';


  ngOnInit(): void {
      // Obtenció del paràmetre d'URL :id
      this.selectedDishId =  parseInt(this.route.snapshot.paramMap.get('id')!);
      this.selectedRestaurant = parseInt(this.route.snapshot.queryParamMap.get('restaurantId')!);

  
      this.dish = this.menuService.getDish(this.selectedDishId) as Dish;
      this.restaurantName = this.menuService.getRestaurant(this.selectedRestaurant)?.name!;
      this.srcImage = this.menuService.getRestaurant(this.selectedRestaurant)?.image!;
      
    }
}
