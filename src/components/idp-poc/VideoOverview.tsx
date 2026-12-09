import { createContext, useContext, useRef, useState, type ReactNode, type RefObject } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Play, X, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "./ui";
import overviewPoster from "@/assets/idp-overview-poster.jpg";

const overviewVideo = {
  id: "7k4Ud7jD6IM",
  title: "What Is Foxit IDP? | Intelligent Document Processing Control Plane",
  poster: overviewPoster,
};

type VideoOverviewApi = { openVideo: (trigger?: HTMLElement | null) => void };

const VideoOverviewContext = createContext<VideoOverviewApi | null>(null);

export function useVideoOverview() {
  const context = useContext(VideoOverviewContext);
  if (!context) throw new Error("useVideoOverview must be used inside VideoOverviewProvider");
  return context;
}

export function VideoOverviewProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  const openVideo = (trigger?: HTMLElement | null) => {
    opener.current =
      trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    setOpen(true);
  };
  return (
    <VideoOverviewContext.Provider value={{ openVideo }}>
      {children}
      <VideoDialog open={open} onOpenChange={setOpen} opener={opener} />
    </VideoOverviewContext.Provider>
  );
}

function VideoDialog({
  open,
  onOpenChange,
  opener,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  opener: RefObject<HTMLElement | null>;
}) {
  const closeControl = useRef<HTMLButtonElement | null>(null);
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {open && (
        <Dialog.Portal>
          <div className="idp-page idp-video-portal">
            <Dialog.Overlay className="idp-video-backdrop" />
            <Dialog.Content className="idp-video-dialog"
              onOpenAutoFocus={(event) => { event.preventDefault(); closeControl.current?.focus(); }}
              onCloseAutoFocus={(event) => { event.preventDefault(); opener.current?.focus(); }}>
              <div className="idp-video-dialog-header">
                <Dialog.Title>Foxit IDP overview video</Dialog.Title>
                <Dialog.Close asChild>
                  <Button ref={closeControl} variant="ghost" size="icon" className="idp-video-close" aria-label="Close video"><X /></Button>
                </Dialog.Close>
              </div>
              <Dialog.Description className="idp-video-dialog-note">
                Foxit Intelligent Document Processing overview.
              </Dialog.Description>
              <div className="idp-video-frame">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${overviewVideo.id}?autoplay=1&rel=0`}
                  title={overviewVideo.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <div className="idp-video-fallback">
                <span>Video not loading?</span>
                <Button asChild variant="link"><a href={`https://www.youtube.com/watch?v=${overviewVideo.id}`} target="_blank" rel="noopener noreferrer">Open on YouTube<ExternalLink aria-hidden="true" /></a></Button>
              </div>
            </Dialog.Content>
          </div>
        </Dialog.Portal>
      )}
    </Dialog.Root>
  );
}

export function VideoOverview() {
  const { openVideo } = useVideoOverview();
  return (
    <section className="idp-video-band" aria-labelledby="idp-video-heading">
      <div className="fx-shell idp-video-grid">
        <div className="idp-video-copy">
          <Eyebrow>Product overview</Eyebrow>
          <h2 id="idp-video-heading">Discover How Foxit IDP Works</h2>
          <p className="idp-video-intro">
            Get an introduction to Foxit Intelligent Document Processing and learn how configurable
            workflows bring document classification, data extraction, validation, and human review together.
          </p>
          <div className="idp-video-actions">
            <Button className="idp-cta" aria-haspopup="dialog" onClick={(event) => openVideo(event.currentTarget)}>
              <Play aria-hidden="true" />Watch the Overview
            </Button>
            <span>Approx. 5 minutes</span>
          </div>
        </div>
        <Button variant="ghost" className="idp-video-poster" aria-haspopup="dialog"
          aria-label="Play Foxit IDP overview video" onClick={(event) => openVideo(event.currentTarget)}>
          <img className="idp-poster-img" src={overviewVideo.poster} alt="" aria-hidden="true" />
          <span className="idp-poster-shade" aria-hidden="true" />
          <span className="idp-poster-play" aria-hidden="true"><Play /></span>
          <span className="idp-poster-caption" aria-hidden="true">Foxit IDP overview<span>PRODUCT OVERVIEW</span></span>
        </Button>
      </div>
    </section>
  );
}
