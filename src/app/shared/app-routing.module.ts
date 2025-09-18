import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomeComponent } from "./component/home/home.component";
import { UsersDashboardComponent } from "./component/users-dashboard/users-dashboard.component";
import { ProductsDashboardComponent } from "./component/products-dashboard/products-dashboard.component";
import { FairsDashboardComponent } from "./component/fairs-dashboard/fairs-dashboard.component";

const routes:Routes=[
{
    path:'home',
    component:HomeComponent
},
{path:'',
redirectTo:'home',
pathMatch:'full'
    },

{
    path:'users',
    component:UsersDashboardComponent
},
{
    path:'products',
    component:ProductsDashboardComponent
},
{
    path:'fairs',
    component:FairsDashboardComponent
}
]




@NgModule({
    imports:[RouterModule.forRoot(routes)],
    exports:[]
})
export class AppRoutingModule{

}










