import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="preview-fallback">
          <h4>Preview unavailable for this component</h4>
          <p>{this.state.error?.message || 'This component may require custom assets, WebGPU, or specific props.'}</p>
          <p className="muted">You can still select it and use it in a project with its required setup.</p>
        </div>
      );
    }
    return this.props.children;
  }
}
