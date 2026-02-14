import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatDialogModule} from '@angular/material/dialog';
import {MatIconModule} from '@angular/material/icon';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { ReactiveFormsModule } from '@angular/forms';
import { PostsdashComponent } from './shared/component/posts/postsdash/postsdash.component';
import { PostscardComponent } from './shared/component/posts/postscard/postscard.component';
import { PostformComponent } from './shared/component/posts/postform/postform.component';
import { TodosdashComponent } from './shared/component/todos/todosdash/todosdash.component';
import { TodosformComponent } from './shared/component/todos/todosform/todosform.component';
import { TodoscardComponent } from './shared/component/todos/todoscard/todoscard.component';
import { UsersdashComponent } from './shared/component/users/usersdash/usersdash.component';
import { UserformComponent } from './shared/component/users/userform/userform.component';
import { UsercardComponent } from './shared/component/users/usercard/usercard.component';
import { HttpClientModule } from '@angular/common/http';
import { summaryPipe } from './shared/pipe/summary.pipe';
import { GetconformComponent } from './shared/component/posts/getconform/getconform.component';
import { AlbumsdashComponent } from './shared/component/albums/albumsdash/albumsdash.component';
import { AlbumslistComponent } from './shared/component/albums/albumslist/albumslist.component';
import { AlbumsformComponent } from './shared/component/albums/albumsform/albumsform.component';

@NgModule({
  declarations: [
    AppComponent,
    PostsdashComponent,
    PostscardComponent,
    PostformComponent,
    TodosdashComponent,
    TodosformComponent,
    TodoscardComponent,
    UsersdashComponent,
    UserformComponent,
    UsercardComponent,
    summaryPipe,
    GetconformComponent,
    AlbumsdashComponent,
    AlbumslistComponent,
    AlbumsformComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatSnackBarModule,
    MatDialogModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
