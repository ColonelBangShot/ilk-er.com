'use client';
import { Component, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

// The 3D scene is decoration. If WebGL is missing or the scene throws,
// the page must still show the CV text, so the scene is isolated here.
const Scene = dynamic(() => import('./Scene'), { ssr: false });

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

class SceneBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    if (typeof console !== 'undefined') console.warn('3D scene disabled:', error?.message || error);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function SceneGuard({ section }) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    setOk(hasWebGL());
  }, []);
  if (!ok) return null;
  return (
    <SceneBoundary>
      <Scene section={section} />
    </SceneBoundary>
  );
}
