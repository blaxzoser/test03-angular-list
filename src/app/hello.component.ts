import { HttpClient } from '@angular/common/http';
import { Component, Input, OnInit } from '@angular/core';
import { Injectable } from '@angular/core';

interface Competition {
  name: string;
  country: string;
  year: number;
  winner: string;
  runnerup: string;
}

interface ApiResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: Competition[];
}

@Injectable({ providedIn: 'root' })
@Component({
  selector: 'hello',
  templateUrl: './hello.component.html',
  styles: [`h1 { font-family: Lato; }`],
})
export class HelloComponent implements OnInit {
  apiResponse?: ApiResponse;
  totalPages?: number;

  constructor(private _http: HttpClient) {}

  ngOnInit(): void {
    this.setResponse(1);
  }

  setResponse(page: number) {
    this._http
      .get<ApiResponse>(
        `https://jsonmock.hackerrank.com/api/football_competitions?page=${page}`
      )
      .subscribe((res) => {
        this.apiResponse = res;
        this.totalPages = res.total_pages;
      });
  }
}
