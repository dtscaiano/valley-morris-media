import { Injectable } from '@angular/core';
import { of, Observable, forkJoin } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { map, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class VideoService {
  private youtubeApiKey = 'AIzaSyAipd7vu4tjBiFT_VIZZqRmbzURbsgQ3-s'; // Get from https://console.cloud.google.com/
  private youtubeApiUrl = 'https://www.googleapis.com/youtube/v3';

  constructor(private http: HttpClient) { }

  getSwimlanes(): Observable<any[]> {
    // Get mock data
    const mockData: any[] = [];

    // Fetch videos from multiple YouTube channels in parallel
    const wtChannelVideos$ = this.getChannelVideos('UCtKXxdqWSajakl7T9n7ticQ');
    const westMorrisCentralVideos$ = this.getChannelVideos('UCyDsv3jp54fJPABtbC0XOSA');
    const hackettstownPublicVideos$ = this.getChannelVideos('UComigkXxJHBM52u9JqYkUNQ');

    return forkJoin([wtChannelVideos$, westMorrisCentralVideos$, hackettstownPublicVideos$]).pipe(
      map(([wtVideos, westMorrisVideos, hackettstownVideos]) => {
        const result = [...mockData]; // Start with any existing mock data
        if (wtVideos && wtVideos.length > 0) {
          result.push({
            title: 'WT Public Recordings',
            videos: wtVideos
          });
        }
        if (westMorrisVideos && westMorrisVideos.length > 0) {
          result.push({
            title: 'West Morris Central',
            videos: westMorrisVideos
          });
        }
        if (hackettstownVideos && hackettstownVideos.length > 0) {
          result.push({
            title: 'Hackettstown Public Schools',
            videos: hackettstownVideos
          });
        }
        return result;
      }),
      catchError(() => {
        // If API calls fail, return mock data without the real channels
        console.warn('Failed to fetch YouTube channel videos. Using mock data only.');
        return of(mockData);
      })
    );
  }

  private getChannelVideos(channelId: string, maxResults: number = 12): Observable<any[]> {
    if (!this.youtubeApiKey || this.youtubeApiKey === 'YOUR_API_KEY_HERE') {
      console.warn('YouTube API key not set. Please add your API key to the VideoService.');
      return of([]);
    }

    const url = `${this.youtubeApiUrl}/search`;
    const params = {
      part: 'snippet',
      channelId: channelId,
      maxResults: maxResults,
      type: 'video',
      order: 'date',
      key: this.youtubeApiKey
    };

    return this.http.get<any>(url, { params }).pipe(
      map(response => {
        if (!response.items || response.items.length === 0) {
          return [];
        }

        return response.items.map((item: any) => ({
          id: item.id.videoId,
          videoId: item.id.videoId,
          title: item.snippet.title,
          thumbnail: item.snippet.thumbnails.medium.url,
          channel: item.snippet.channelTitle,
          views: 'N/A',
          uploadDate: this.formatDate(item.snippet.publishedAt),
          description: item.snippet.description,
          publishedAt: new Date(item.snippet.publishedAt)
        }));
      }),
      catchError((error) => {
        console.error('Error fetching YouTube videos:', error);
        return of([]);
      })
    );
  }

  private formatDate(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'today';
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
  }
}
