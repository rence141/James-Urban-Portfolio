import { Component } from 'react';

/**
 * If WebGL/three.js fails for any reason, swap to the hand-built CSS pole
 * instead of leaving a broken canvas in the layout.
 */
export default class CanvasBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    if (import.meta.env.DEV) {
      console.warn('3D scene unavailable, using static fallback.', error);
    }
  }

  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}
