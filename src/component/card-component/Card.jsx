// const Card = ({ children }) => {
//   return (
//     <div>
//       {children}
//     </div>
//   );
// };

const Card = ({ children, ...props }) => { // karna aku mau setting pake style aku pake ...props
  return (
    <div {...props}>
      {children}
    </div>
  );
};


export default Card;