import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { VideoService } from '../services/video.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  swimlanes: any[] = [];
  latestVideos: any[] = [];
  isLoading = true;
  errorMessage = '';
  selectedVideo: any = null;

  constructor(
    private videoService: VideoService,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit() {
    this.loadSwimlanes();
  }

  loadSwimlanes() {
    this.isLoading = true;
    this.videoService.getSwimlanes().subscribe(
      (data) => {
        this.swimlanes = data;
        this.extractLatestVideos();
        this.isLoading = false;
      },
      (error) => {
        this.errorMessage = 'Failed to load video swimlanes';
        this.isLoading = false;
        console.error('Error loading swimlanes:', error);
      }
    );
  }

  private extractLatestVideos() {
    // Collect all videos from all swimlanes
    const allVideos: any[] = [];
    this.swimlanes.forEach(swimlane => {
      if (swimlane.videos) {
        allVideos.push(...swimlane.videos);
      }
    });

    // Sort by publishedAt date (most recent first) and take top 5
    this.latestVideos = allVideos
      .filter(video => video.publishedAt) // Only videos with dates
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      .slice(0, 5);
  }

  onVideoSelect(video: any) {
    this.selectedVideo = video;
    // Scroll to top to show the selected video section
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  closePlayer() {
    this.selectedVideo = null;
  }

  getEmbedUrl(videoId?: string): SafeResourceUrl {
    if (!videoId) {
      return this.sanitizer.bypassSecurityTrustResourceUrl('about:blank');
    }

    const url = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
