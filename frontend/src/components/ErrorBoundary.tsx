import React from "react";

class ErrorBoundary
extends React.Component<any, any> {

  constructor(props: any) {

    super(props);

    this.state = {

      hasError: false,

    };

  }

  static getDerivedStateFromError() {

    return {

      hasError: true,

    };

  }

  render() {

    if (this.state.hasError) {

      return (

        <div
          className="
            h-screen
            flex
            items-center
            justify-center
            bg-black
            text-white
            text-3xl
            font-bold
          "
        >

          Something went wrong.

        </div>

      );

    }

    return this.props.children;

  }

}

export default ErrorBoundary;