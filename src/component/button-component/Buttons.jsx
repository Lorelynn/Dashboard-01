const Buttons = ({ children, ...props }) => { // karna aku mau setting pake style aku pake ...props buat nampung object style, classname, dll
  return (
    <button {...props}>
      {children}
    </button>
  );
};

export default Buttons;
